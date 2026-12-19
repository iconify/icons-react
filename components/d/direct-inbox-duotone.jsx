import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/tdln3yb2i.css';
import '../../css/f/fqfo3z1lb.css';
import '../../css/v/v5eydpbjl.css';
import '../../css/b/boogmqbwg.css';
import '../../css/p/pljyusweu.css';
import '../../css/z/zumpf1b-o.css';
import '../../css/n/n5cnmibyn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="tdln3yb2i"/><path class="fqfo3z1lb"/><path class="v5eydpbjl"/></g><path class="boogmqbwg"/><path class="pljyusweu"/><path class="zumpf1b-o"/><path class="n5cnmibyn"/></g>`,
		"fallback": "fmicon:direct-inbox-duotone",
	});
}

export default Component;
