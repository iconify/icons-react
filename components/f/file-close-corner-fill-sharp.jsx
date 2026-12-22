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
		"content": `<style>.fukwrbe9r {
  fill: currentColor;
  d: path("M5 2h8c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v3a1 1 0 0 1-1 1h-2.991A2.985 2.985 0 0 0 13 16.009v3.995c-.002.251.029.504.09.747A1 1 0 0 1 12.121 22H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1m8 2v4h4Zm3.707 11.293L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}
</style><path class="fukwrbe9r"/>`,
		"fallback": "coolicons:file-close-corner-fill-sharp",
	});
}

export default Component;
