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
		"content": `<style>.yezkpz3_z {
  fill: currentColor;
  d: path("m3.707 1.293l19 19a.999.999 0 1 1-1.414 1.414L16 16.414V18a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-3c0-.17-.141-.401-.225-.542q-.195-.325-.786-1.102C6.013 12.076 5 10.686 5 9c0-1.017.218-2.017.646-2.94L2.293 2.707a.999.999 0 1 1 1.414-1.414m6.06 3.231L8.299 3.056A7.001 7.001 0 0 1 19 9c0 1.271-.601 2.427-1.313 3.444ZM15 20a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2Z");
}
</style><path class="yezkpz3_z"/>`,
		"fallback": "coolicons:bulb-off-fill-sharp",
	});
}

export default Component;
