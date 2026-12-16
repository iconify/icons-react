import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/t/trjyazfbq.css';
import '../../css/r/rz9wtv9ou.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/j/jd64qhwdo.css';
import '../../css/h/hs0m2ib6o.css';
import '../../css/g/gzv2ifc4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="trjyazfbq wm-deco"/><path class="rz9wtv9ou wm-deco"/><path class="o7-ag87sb wm-deco"/><path class="jd64qhwdo wm-k"/><path class="hs0m2ib6o wm-a"/><path class="gzv2ifc4k wm-k"/></g>`,
		"fallback": "withicons:message-circle-reply-blueprint",
	});
}

export default Component;
