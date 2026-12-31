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
		"content": `<style>.isd4fnbrm {
  fill: currentColor;
  d: path("M12.293 3.293a1 1 0 0 1 1.101-.212l7 3a1 1 0 0 1 .313 1.626l-7 7a.998.998 0 0 1-1.626-.313l-2.357-5.5l-3.583 4.299L8.693 20H13a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2h2.557l-2.493-6.649a1 1 0 0 1 .168-.991l5-6a1 1 0 0 1 .061-.067Z");
}
</style><path class="isd4fnbrm"/>`,
		"fallback": "coolicons:desk-lamp-fill-sharp",
	});
}

export default Component;
