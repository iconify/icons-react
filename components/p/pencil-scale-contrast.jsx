import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/l/lbz2kubqv.css';
import '../../css/s/s2ufwbcuc.css';
import '../../css/h/hf5_0bczj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="lbz2kubqv"/><path class="s2ufwbcuc"/></g><path class="hf5_0bczj"/>`,
		"fallback": "pikaicons:pencil-scale-contrast",
	});
}

export default Component;
