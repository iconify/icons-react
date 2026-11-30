import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/f/fgb-j-doz.css';
import '../../css/h/h2-2dgnfu.css';
import '../../css/t/t_vhchbrl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="fgb-j-doz"/><path class="h2-2dgnfu"/><path class="t_vhchbrl"/></g>`,
		"fallback": "kineticons:columns-4-duotone",
	});
}

export default Component;
