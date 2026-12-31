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
		"content": `<style>.g200ib5xx {
  fill: currentColor;
  d: path("M8 10v-.987l-.001-.002c-.028-.134-.107-.261-.177-.375a4.9 4.9 0 0 0-1.458-1.458c-.114-.07-.241-.149-.375-.177L5.986 7a1 1 0 0 1 0-2l.003-.001c.134-.028.261-.107.375-.177a4.9 4.9 0 0 0 1.458-1.458c.07-.114.149-.241.177-.375L8 2.986a1 1 0 0 1 2 0l.001.003c.028.134.107.261.177.375a4.9 4.9 0 0 0 1.458 1.458c.114.07.241.149.375.177l.003.001a1 1 0 0 1 0 2l-.003.001c-.134.028-.261.107-.375.177a4.9 4.9 0 0 0-1.458 1.458c-.07.114-.149.241-.177.375L10 9.013V10h5a1.001 1.001 0 0 1 .762 1.648l-2 2.35l-.011.012q-.36.383-.647.824a5.83 5.83 0 0 0-.346 5.727A1 1 0 0 1 11.859 22H3a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1Zm-2 7v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0m4 0v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0m11.321 2.907l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><path class="g200ib5xx"/>`,
		"fallback": "coolicons:agent-search-corner-fill-sharp",
	});
}

export default Component;
