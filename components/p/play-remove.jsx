import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ciyv5-mdf.css';
import '../../css/e/ee7k38byb.css';
import '../../css/u/uj--bbbgm.css';
import '../../css/x/xcsm60brv.css';
import '../../css/i/imi5iyxrc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ciyv5-mdf"/><path class="ee7k38byb"/><path class="uj--bbbgm"/><path class="xcsm60brv"/><path class="imi5iyxrc"/></g>`,
		"fallback": "fmicon:play-remove",
	});
}

export default Component;
