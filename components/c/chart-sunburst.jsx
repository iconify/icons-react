import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gp0egaclj.css';
import '../../css/v/v90gbqbox.css';
import '../../css/u/uyug67bjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="gp0egaclj"/><circle class="v90gbqbox"/><path class="uyug67bjq"/><line x1="17.8" x2="20.69" y1="13.55" y2="14.33"/><line x1="12" x2="12" y1="9" y2="6"/><line x1="14.6" x2="17.2" y1="13.5" y2="15"/><line x1="9.4" x2="6.8" y1="13.5" y2="15"/></g>`,
		"fallback": "nodo:chart-sunburst",
	});
}

export default Component;
