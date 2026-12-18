import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rkx1zc34w.css';
import '../../css/z/z68bwob_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rkx1zc34w"/><path class="z68bwob_v"/>`,
		"fallback": "pikaicons:rocket-ship-contrast",
	});
}

export default Component;
