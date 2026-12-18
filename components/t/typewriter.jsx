import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a9mn4p41k.css';
import '../../css/g/gvbcsfkmf.css';
import '../../css/r/rj2zwm8lv.css';
import '../../css/a/ar6c47b9l.css';
import '../../css/c/ca18o5b9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a9mn4p41k"/><line x1="3" x2="21" y1="8.5" y2="8.5"/><rect class="gvbcsfkmf"/><circle class="rj2zwm8lv"/><circle class="ar6c47b9l"/><circle class="ca18o5b9g"/><line x1="9" x2="15" y1="18.25" y2="18.25"/><line x1="10" x2="14" y1="5.75" y2="5.75"/></g>`,
		"fallback": "nodo:typewriter",
	});
}

export default Component;
