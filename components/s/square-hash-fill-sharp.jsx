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
		"content": `<style>.sbglqqbxg {
  fill: currentColor;
  d: path("M2 21V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1m9.62-12l.361-1.804a1.001 1.001 0 0 0-1.962-.392L9.58 9H8a1 1 0 0 0 0 2h1.18l-.4 2H8a1 1 0 0 0 0 2h.38l-.361 1.804a1.001 1.001 0 0 0 1.962.392L10.42 15h1.96l-.361 1.804a1.001 1.001 0 0 0 1.962.392L14.42 15H16a1 1 0 0 0 0-2h-1.18l.4-2H16a1 1 0 0 0 0-2h-.38l.361-1.804a1.001 1.001 0 0 0-1.962-.392L13.58 9Zm1.56 2l-.4 2h-1.96l.4-2Z");
}
</style><path class="sbglqqbxg"/>`,
		"fallback": "coolicons:square-hash-fill-sharp",
	});
}

export default Component;
