import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rdky6acza.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/o/o8i01xbxz.css';
import '../../css/p/pov_ehbdu.css';
import '../../css/l/lu5gijbri.css';
import '../../css/z/zl3gdkb7o.css';
import '../../css/s/szb355bfk.css';
import '../../css/w/weesj-jyv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rdky6acza"/><g class="n52mgrb1s"><path class="o8i01xbxz"/><path class="pov_ehbdu"/><path class="lu5gijbri"/><path class="zl3gdkb7o"/></g><path class="szb355bfk"/><path class="weesj-jyv"/></g>`,
		"fallback": "fmicon:grid-eraser-twotone",
	});
}

export default Component;
