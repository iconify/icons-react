import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/a/a72ax3b1p.css';
import '../../css/v/vu0qvbbbp.css';
import '../../css/p/pd6e0tbfj.css';
import '../../css/j/jd1kfnb7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="a72ax3b1p"/><path class="vu0qvbbbp"/></g><path class="pd6e0tbfj"/><path class="jd1kfnb7r"/>`,
		"fallback": "pikaicons:crypto-currency-ethereum-contrast",
	});
}

export default Component;
