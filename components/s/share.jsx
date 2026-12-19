import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/syq4fbb0v.css';
import '../../css/f/fd6cg_bri.css';
import '../../css/r/rsdzggbiw.css';
import '../../css/r/rptta-i2x.css';
import '../../css/a/a72gx39ss.css';
import '../../css/z/z_-hyzphw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="syq4fbb0v"/><path class="fd6cg_bri"/><path class="rsdzggbiw"/><path class="rptta-i2x"/><path class="a72gx39ss"/><path class="z_-hyzphw"/></g>`,
		"fallback": "fmicon:share",
	});
}

export default Component;
