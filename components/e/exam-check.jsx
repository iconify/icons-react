import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uhqmnbc9b.css';
import '../../css/z/z9ym2obho.css';
import '../../css/u/uksx14bhq.css';
import '../../css/p/plkvp939a.css';
import '../../css/q/qlwg0ojds.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uhqmnbc9b"/><line x1="7.75" x2="11" y1="7.25" y2="7.25"/><circle class="z9ym2obho"/><circle class="uksx14bhq"/><path class="plkvp939a"/><circle class="qlwg0ojds"/><path class="hgmq58j-w"/></g>`,
		"fallback": "nodo:exam-check",
	});
}

export default Component;
