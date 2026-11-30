import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/da7qwgblb.css';
import '../../css/f/ffs26fbkv.css';
import '../../css/a/a6gllsb5h.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/g/gl3o38_gx.css';
import '../../css/j/j2xhv4b7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="da7qwgblb"/><path class="ffs26fbkv"/><path class="a6gllsb5h"/><path class="sxs-rfblv"/><path class="gl3o38_gx"/><path class="j2xhv4b7i"/></g>`,
		"fallback": "kineticons:monitor-off-duotone",
	});
}

export default Component;
