import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s79yw9bnu.css';
import '../../css/s/sg3l0jafd.css';
import '../../css/h/hw5b4u2ui.css';
import '../../css/z/zpguv80vz.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/g/gwohp6bok.css';
import '../../css/y/yyfx1nbeo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s79yw9bnu"/><path class="sg3l0jafd"/><path class="hw5b4u2ui"/><path class="zpguv80vz"/><path class="sxs-rfblv"/><path class="gwohp6bok"/><path class="yyfx1nbeo"/></g>`,
		"fallback": "kineticons:shrimp-off",
	});
}

export default Component;
