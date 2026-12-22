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
		"content": `<style>.hxnfotp-n {
  fill: currentColor;
  d: path("M5 4a1 1 0 0 1 0-2h2a1 1 0 0 1 0 2Zm5-2h4a1 1 0 0 1 1 1a3 3 0 1 1-6 0a1 1 0 0 1 1-1m9 0a1 1 0 0 1 0 2h-2a1 1 0 0 1 0-2Zm-2.757 3.828l1.414 1.415a1.002 1.002 0 0 1-.448 1.673a1 1 0 0 1-.966-.259l-1.415-1.414a1 1 0 0 1 0-1.415a1 1 0 0 1 1.415 0M9.172 7.243L7.757 8.657a1 1 0 0 1-1.414-1.414l1.414-1.415a1 1 0 0 1 1.415 0c.39.391.39 1.024 0 1.415M13 9a1 1 0 0 1-2 0V8a1 1 0 0 1 2 0Zm-3.883 3l-.5 4H4.219l.811-3.243A1 1 0 0 1 6 12Zm1.516 4l.5-4h1.734l.5 4Zm9.148 0h-4.398l-.5-4H18a1 1 0 0 1 .97.757ZM3.719 18h4.648l-.5 4H4a.998.998 0 0 1-.97-1.243Zm10.398 4H9.883l.5-4h3.234Zm2.016 0l-.5-4h4.648l.689 2.757A.998.998 0 0 1 20 22Z");
}
</style><path class="hxnfotp-n"/>`,
		"fallback": "coolicons:solar-panel-sun-fill-round",
	});
}

export default Component;
