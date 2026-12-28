import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/brqy3ac2d.css';
import '../../css/y/y9omcfbum.css';
import '../../css/n/ns950nbwh.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="brqy3ac2d"/><path class="y9omcfbum"/><path class="ns950nbwh"/>`,
		"fallback": "flag:cg-4x3",
	});
}

export default Component;
