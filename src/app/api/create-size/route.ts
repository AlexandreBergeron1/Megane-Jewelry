import { NextResponse } from "next/server";
import { customizationsV3 } from "@wix/stores";

export async function GET() {
  const customization = {
    customizationRenderType: customizationsV3.CustomizationRenderType.TEXT_CHOICES,
    customizationType: customizationsV3.CustomizationType.MODIFIER,
    name: "Size",
    choicesSettings: {
      choices: ["18″", "20″", "22″", "24″"].map((size) => ({
        choiceType: customizationsV3.ChoiceType.CHOICE_TEXT,
        name: size,
      })),
    },
  };

  const response = await customizationsV3.createCustomization(customization);
  console.log("created customization:", JSON.stringify(response, null, 2));
  return NextResponse.json(response);
}