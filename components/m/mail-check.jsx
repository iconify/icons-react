import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/l/l4xskz8ds.css';
import '../../css/i/iyl8ckb5g.css';
import '../../css/t/ttg452bci.css';
import '../../css/z/zkwf16bxx.css';
import '../../css/a/avzybsbrn.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG2msegdPS" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="l4xskz8ds"/></mask><clipPath id="SVGUNXW2bfQ" clipPathUnits="userSpaceOnUse"><path class="iyl8ckb5g"/></clipPath></defs><g mask="url(#SVG2msegdPS)"><path class="ttg452bci"/></g><g clip-path="url(#SVGUNXW2bfQ)" mask="url(#SVG2msegdPS)"><path class="zkwf16bxx"/></g><path class="avzybsbrn"/></g>`,
		"fallback": "kubai-duotone:mail-check",
	});
}

export default Component;
