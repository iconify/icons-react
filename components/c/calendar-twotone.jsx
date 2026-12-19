import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkqflubgu.css';
import '../../css/p/psp21lhhm.css';
import '../../css/z/z6mag9kwd.css';
import '../../css/l/l86wnbchs.css';
import '../../css/p/pcr0do81s.css';
import '../../css/a/a5vm_gbyy.css';
import '../../css/q/qj_531ivl.css';
import '../../css/x/x68dwvzkn.css';
import '../../css/m/m3yyxpb3t.css';
import '../../css/y/y-12p5nni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bkqflubgu"/><path class="psp21lhhm"/><path class="z6mag9kwd"/><path class="l86wnbchs"/><path class="pcr0do81s"/><path class="a5vm_gbyy"/><path class="qj_531ivl"/><path class="x68dwvzkn"/><path class="m3yyxpb3t"/><path class="y-12p5nni"/></g>`,
		"fallback": "fmicon:calendar-twotone",
	});
}

export default Component;
