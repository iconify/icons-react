import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/ix004jq6z.css';
import '../../css/d/dbnfcoudf.css';
import '../../css/h/ht2ilyb_h.css';
import '../../css/x/xqpxlwl3l.css';
import '../../css/m/mhemkvj0k.css';
import '../../css/l/lhsv7ynwz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGsVUOqd7W" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ix004jq6z"/><path class="dbnfcoudf"/></mask><g mask="url(#SVGsVUOqd7W)"><path class="ht2ilyb_h"/></g><path class="xqpxlwl3l"/><path class="mhemkvj0k"/><path class="lhsv7ynwz"/></g>`,
		"fallback": "kineticons:battery-warning-filled",
	});
}

export default Component;
