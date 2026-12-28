import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/maggq5byx.css';
import '../../css/h/hqaczlbvu.css';
import '../../css/b/bnx_r5b5i.css';
import '../../css/y/y1ota-brj.css';
import '../../css/m/ml1lpw-qe.css';
import '../../css/c/cd0n14hha.css';
import '../../css/d/dz9auwwmv.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="maggq5byx"/><path class="hqaczlbvu"/><path class="bnx_r5b5i"/><path class="y1ota-brj"/><path class="ml1lpw-qe"/><path class="cd0n14hha"/><circle class="dz9auwwmv"/>`,
		"fallback": "flag:mk-4x3",
	});
}

export default Component;
