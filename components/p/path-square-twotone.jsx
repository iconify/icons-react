import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/o/o1mx9gsss.css';
import '../../css/e/es4zsctui.css';
import '../../css/o/ov38tt8zx.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="o1mx9gsss"/><path class="es4zsctui"/><path class="ov38tt8zx"/></g><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:path-square-twotone",
	});
}

export default Component;
