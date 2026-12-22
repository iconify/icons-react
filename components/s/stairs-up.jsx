import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/l/lu2hb7mdt.css';
import '../../css/x/x77ycccyl.css';
import '../../css/k/kp8pivbao.css';
import '../../css/p/pbs-kebiz.css';
import '../../css/u/u3da8cbjz.css';
import '../../css/u/u9fdg6bjg.css';
import '../../css/z/zu9r-8b6f.css';
import '../../css/k/kcoq-ww9g.css';
import '../../css/i/iqd4nc32d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="lu2hb7mdt"/><path class="x77ycccyl"/><path class="kp8pivbao"/><path class="pbs-kebiz"/><path class="u3da8cbjz"/><path class="u9fdg6bjg"/><path class="zu9r-8b6f"/><path class="kcoq-ww9g"/><path class="iqd4nc32d"/></g>`,
		"fallback": "matita:stairs-up",
	});
}

export default Component;
