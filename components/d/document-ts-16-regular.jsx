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
		"content": `<style>.u1cm8ybsq {
  fill: currentColor;
  d: path("M4 10a.5.5 0 0 1 0 1H3v3.5a.5.5 0 0 1-1 0V11H1a.5.5 0 0 1 0-1zm2.51-.01c.75 0 1.31.6 1.37.67c.18.21.17.52-.04.71c-.2.18-.52.17-.7-.04c-.08-.09-.37-.34-.63-.34c-.28 0-.5.22-.5.5c0 .23.11.32.67.53c.53.2 1.33.5 1.33 1.47c0 .83-.67 1.5-1.5 1.5l-.009.01c-.75 0-1.31-.6-1.37-.67a.505.505 0 0 1 .04-.71c.21-.19.52-.17.71.04c.08.08.37.33.63.33c.28 0 .5-.22.5-.5c0-.23-.11-.32-.68-.53c-.53-.2-1.32-.5-1.32-1.47c0-.83.67-1.5 1.5-1.5M8.587 1a1.5 1.5 0 0 1 1.06.44l2.914 2.914a1.5 1.5 0 0 1 .44 1.06V13a2 2 0 0 1-2 2H8.49c.221-.29.381-.63.458-1H11a1 1 0 0 0 1-1V6H9.5A1.5 1.5 0 0 1 8 4.5V2H5a1 1 0 0 0-1 1v6H3V3a2 2 0 0 1 2-2zM9 4.5a.5.5 0 0 0 .5.5h2.293L9 2.207z");
}
</style><path class="u1cm8ybsq"/>`,
		"fallback": "fluent:document-ts-16-regular",
	});
}

export default Component;
