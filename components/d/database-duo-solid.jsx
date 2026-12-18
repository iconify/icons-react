import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kf_sedcdg.css';
import '../../css/z/zr3m0j8kt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="kf_sedcdg"/><path clip-rule="evenodd" class="zr3m0j8kt"/>`,
		"fallback": "pikaicons:database-duo-solid",
	});
}

export default Component;
