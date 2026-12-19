import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n9_-bvkuy.css';
import '../../css/k/kan30vhww.css';
import '../../css/q/qn0qh2cwy.css';
import '../../css/f/ff7uzcb3i.css';
import '../../css/c/c4pnnpilr.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/b/bs844dz6p.css';
import '../../css/d/dx0ii281a.css';
import '../../css/g/glqzoyy1f.css';
import '../../css/v/vz_4s46bc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n9_-bvkuy"/><path class="kan30vhww"/><path class="qn0qh2cwy"/><path class="ff7uzcb3i"/><path class="c4pnnpilr"/><g class="n52mgrb1s"><path class="bs844dz6p"/><path class="dx0ii281a"/><path class="glqzoyy1f"/><path class="vz_4s46bc"/></g></g>`,
		"fallback": "fmicon:music-circle-twotone",
	});
}

export default Component;
