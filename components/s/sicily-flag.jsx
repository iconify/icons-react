import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wcpth-wqs.css';
import '../../css/o/obk3inbch.css';
import '../../css/d/dmpamjbcx.css';
import '../../css/v/vnaojsrxq.css';
import '../../css/i/ichvr3bdd.css';
import '../../css/j/jk26-or0c.css';
import '../../css/v/vdabpf6jm.css';
import '../../css/h/hvcsp2krh.css';
import '../../css/w/w2rr-2bce.css';
import '../../css/q/qy525jbwx.css';

const viewBox = {"width":72,"height":72};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wcpth-wqs"/><path class="obk3inbch"/><path class="dmpamjbcx"/><g class="vnaojsrxq"><path class="ichvr3bdd"/><path class="jk26-or0c"/><path class="vdabpf6jm"/><path class="hvcsp2krh"/><path class="w2rr-2bce"/></g><path class="qy525jbwx"/>`,
		"fallback": "openmoji:sicily-flag",
	});
}

export default Component;
