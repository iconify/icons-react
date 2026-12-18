import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/ms_hsub0u.css';
import '../../css/u/u0weaub-t.css';
import '../../css/h/hi3p4-b9u.css';
import '../../css/z/zc1sx5bla.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ms_hsub0u"/><path class="u0weaub-t"/><path class="hi3p4-b9u"/><path class="zc1sx5bla"/>`,
		"fallback": "pikaicons:share-01-duo-stroke",
	});
}

export default Component;
