import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m_qi_zbvu.css';
import '../../css/k/kji2bhbmy.css';
import '../../css/r/rqnq57ujo.css';
import '../../css/s/slog7eb0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m_qi_zbvu"/><line x1="12" x2="12" y1="2.75" y2="4.5"/><line x1="7.75" x2="8.75" y1="3.5" y2="4.75"/><line x1="16.25" x2="15.25" y1="3.5" y2="4.75"/><circle class="kji2bhbmy"/><circle class="rqnq57ujo"/><circle class="slog7eb0l"/></g>`,
		"fallback": "nodo:mind-blown",
	});
}

export default Component;
