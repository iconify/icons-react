import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/f/f6atp-nnt.css';
import '../../css/q/qfzwfdcxd.css';
import '../../css/f/f1kn-jbyl.css';
import '../../css/f/f1dzupiav.css';
import '../../css/m/m2ypk7cyg.css';
import '../../css/o/oz22kg9fx.css';
import '../../css/n/nqdkwpb9p.css';
import '../../css/d/dc8nmnbsx.css';
import '../../css/l/l7tz4wtzp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="f6atp-nnt"/><path class="qfzwfdcxd"/><path class="f1kn-jbyl"/><path class="f1dzupiav"/><path class="m2ypk7cyg"/><path class="oz22kg9fx"/><path class="nqdkwpb9p"/><path class="dc8nmnbsx"/><path class="l7tz4wtzp"/></g>`,
		"fallback": "kineticons:eye-dashed-duotone",
	});
}

export default Component;
