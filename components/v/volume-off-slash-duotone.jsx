import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o_7eafbef.css';
import '../../css/a/aholjsb-f.css';
import '../../css/s/sgtw9mbdc.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/y/yw3uwm42m.css';
import '../../css/o/oplcubbkw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o_7eafbef"/><path class="aholjsb-f"/><path class="sgtw9mbdc"/><path class="sxs-rfblv"/><path class="yw3uwm42m"/><path class="oplcubbkw"/></g>`,
		"fallback": "kineticons:volume-off-slash-duotone",
	});
}

export default Component;
