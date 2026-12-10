import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.p08l8r0-k {
  fill: currentColor;
  d: path("M4 10a.5.5 0 0 1 0 1H3v3.5a.5.5 0 0 1-1 0V11H1a.5.5 0 0 1 0-1zm2.51-.01c.75 0 1.31.6 1.37.67c.18.21.17.52-.04.71c-.2.18-.52.17-.7-.04c-.08-.09-.37-.34-.63-.34c-.28 0-.5.22-.5.5c0 .23.11.32.67.53c.53.2 1.33.5 1.33 1.47c0 .83-.67 1.5-1.5 1.5l-.009.01c-.75 0-1.31-.6-1.37-.67a.505.505 0 0 1 .04-.71c.21-.19.52-.17.71.04c.08.08.37.33.63.33c.28 0 .5-.22.5-.5c0-.23-.11-.32-.68-.53c-.53-.2-1.32-.5-1.32-1.47c0-.83.67-1.5 1.5-1.5M8 4.5A1.5 1.5 0 0 0 9.5 6H13v7.5a1.5 1.5 0 0 1-1.5 1.5H8.49c.32-.42.511-.942.511-1.51c0-.61-.19-1.07-.46-1.42c.58-.55.62-1.48.08-2.08c-.15-.17-.96-1-2.12-1c-.534 0-1.03.169-1.436.454A1.5 1.5 0 0 0 4 9H3V2.5A1.5 1.5 0 0 1 4.5 1H8zm4.75.5H9.5a.5.5 0 0 1-.5-.5V1.25z");
}
</style><path class="p08l8r0-k"/>`,
		"fallback": "fluent:document-ts-16-filled",
	});
}

export default Component;
