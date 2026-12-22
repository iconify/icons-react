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
		"content": `<style>.i3nm0o9bq {
  fill: currentColor;
  d: path("m7.414 18l-3.707 3.707A1 1 0 0 1 2 21V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1ZM13.8 6.6a1 1 0 0 0-1.6-1.2l-3 4A.999.999 0 0 0 10 11h2l-1.8 2.4a1 1 0 0 0 1.6 1.2l3-4A.999.999 0 0 0 14 9h-2Z");
}
</style><path class="i3nm0o9bq"/>`,
		"fallback": "coolicons:chat-zap-fill-sharp",
	});
}

export default Component;
