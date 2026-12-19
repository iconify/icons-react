import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yx80_wb5d.css';
import '../../css/h/h6vn0y_ed.css';
import '../../css/z/zsd_kzb9k.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/c/c6vcvl3hk.css';
import '../../css/l/lzlcwdxyf.css';
import '../../css/s/sp-snzbtt.css';
import '../../css/w/wsspdjqnc.css';
import '../../css/o/o_355-buh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yx80_wb5d"/><path class="h6vn0y_ed"/><path class="zsd_kzb9k"/><g class="n52mgrb1s"><path class="c6vcvl3hk"/><path class="lzlcwdxyf"/></g><path class="sp-snzbtt"/><path class="wsspdjqnc"/><path class="o_355-buh"/><path class="sp-snzbtt"/></g>`,
		"fallback": "fmicon:devices-twotone",
	});
}

export default Component;
