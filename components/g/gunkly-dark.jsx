import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u106jx6hk.css';
import '../../css/s/skcl65ydi.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u106jx6hk"/><path class="skcl65ydi"/>`,
		"fallback": "selfhst:gunkly-dark",
	});
}

export default Component;
