import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/iw-35jbot.css';
import '../../css/m/m2lyxjrcz.css';
import '../../css/a/ax153ac4l.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/v/vncrqpb2o.css';
import '../../css/f/fs7b3abcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="iw-35jbot"/><path class="m2lyxjrcz"/><path class="ax153ac4l"/></g><path class="g7faa2bnd"/><path class="vncrqpb2o"/><path class="fs7b3abcn"/></g>`,
		"fallback": "fmicon:eraser-type-paragraph-character-duotone",
	});
}

export default Component;
