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
		"content": `<style>.k6l1t2bms {
  fill: currentColor;
  d: path("m2.019 20.804l.935-4.673a9.945 9.945 0 1 1 18.989-4.319a1 1 0 0 1-1.43.922a5.83 5.83 0 0 0-6.638 1.139a5.84 5.84 0 0 0-1.141 6.64a1 1 0 0 1-.922 1.43a9.8 9.8 0 0 1-3.943-.897l-4.673.935a1 1 0 0 1-1.177-1.177m19.302-.897l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><path class="k6l1t2bms"/>`,
		"fallback": "coolicons:chat-circle-search-corner-fill-sharp",
	});
}

export default Component;
