import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/b/bcveskbzm.css';
import '../../css/o/orkqh-bto.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/r/rils16szk.css';
import '../../css/v/v3uzkxb0u.css';
import '../../css/g/gzv2ifc4k.css';
import '../../css/d/d6b7dubbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="bcveskbzm wm-deco"/><path class="orkqh-bto wm-deco"/><path class="o7-ag87sb wm-deco"/><path class="rils16szk wm-k"/><path class="v3uzkxb0u wm-s"/><path class="gzv2ifc4k wm-k"/><path class="d6b7dubbd wm-s"/></g>`,
		"fallback": "withicons:message-circle-off-blueprint",
	});
}

export default Component;
