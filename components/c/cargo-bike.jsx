import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/em3y75frz.css';
import '../../css/z/z_26mrcru.css';
import '../../css/k/k76cdyaze.css';
import '../../css/j/j523bmi0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="em3y75frz"/><circle class="z_26mrcru"/><path class="k76cdyaze"/><rect class="j523bmi0t"/></g>`,
		"fallback": "siunta:cargo-bike",
	});
}

export default Component;
