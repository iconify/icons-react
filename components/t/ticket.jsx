import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/s6h3fhb6g.css';
import '../../css/h/hmatt3xsk.css';
import '../../css/e/e53fu8bym.css';
import '../../css/p/pp5kuo6na.css';
import '../../css/p/pwcniabdc.css';
import '../../css/j/js32nwi5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="s6h3fhb6g"/><path class="hmatt3xsk"/><path class="e53fu8bym"/><path class="pp5kuo6na"/><path class="pwcniabdc"/><path class="js32nwi5v"/></g>`,
		"fallback": "matita:ticket",
	});
}

export default Component;
