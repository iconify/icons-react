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
		"content": `<style>.wujo6fbpy {
  fill: currentColor;
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m18 10v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1a3 3 0 1 1 6 0a1 1 0 0 1 1 1m-9.773-1.157c-.152.367-.229.76-.227 1.157v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .826-3.298A6.9 6.9 0 0 1 5.11 15.18a6.9 6.9 0 0 1 3.208-1.146a6.9 6.9 0 0 1 3.369.5a1 1 0 0 1 .541 1.307ZM19 16a1 1 0 0 0-2 0Zm-3 2v2h4v-2Z");
}
</style><path class="wujo6fbpy"/>`,
		"fallback": "coolicons:user-lock-corner-fill-sharp",
	});
}

export default Component;
