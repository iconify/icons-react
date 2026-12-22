import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.edaajzb2x {
  fill: currentColor;
  d: path("M3.414 4h17.172l-6 6H9.414ZM4 7.414l4.293 4.293A1 1 0 0 0 9 12h6a1 1 0 0 0 .707-.293L22 5.414V12a1 1 0 0 1-1 1h-.002q-.22-.002-.439.028l-.007.001a3 3 0 0 0-1.677.846l-1.293 1.293a1 1 0 0 1-1.175.177a3 3 0 0 0-3.269.296a2.94 2.94 0 0 0-.985 1.399a2.95 2.95 0 0 0-.063 1.71a.997.997 0 0 1-.968 1.25H3a1 1 0 0 1-1-1V5.414Zm11.707 9.879L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="edaajzb2x"/>`,
		"fallback": "coolicons:mail-check-corner-fill-sharp",
	});
}

export default Component;
