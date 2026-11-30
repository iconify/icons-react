import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/slbxtmb2j.css';
import '../../css/c/cqgy1ctjy.css';
import '../../css/i/im9_o3bey.css';
import '../../css/h/h7iebbc_c.css';
import '../../css/l/lx00ynbbb.css';
import '../../css/x/xm5ngdc4a.css';
import '../../css/m/m-tpw-70v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="slbxtmb2j"/><path class="cqgy1ctjy"/><path class="im9_o3bey"/><path class="h7iebbc_c"/><path class="lx00ynbbb"/><path class="xm5ngdc4a"/><path class="m-tpw-70v"/><path class="slbxtmb2j"/></g>`,
		"fallback": "kineticons:briefcase-conveyor-belt-duotone",
	});
}

export default Component;
