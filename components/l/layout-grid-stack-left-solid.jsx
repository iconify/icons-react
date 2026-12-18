import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xh9d8p9xa.css';
import '../../css/k/kiazfcdau.css';
import '../../css/a/acj3kwbci.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xh9d8p9xa"/><path class="kiazfcdau"/><path class="acj3kwbci"/>`,
		"fallback": "pikaicons:layout-grid-stack-left-solid",
	});
}

export default Component;
