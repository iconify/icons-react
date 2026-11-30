import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/ki9m8mdiq.css';
import '../../css/v/vu0_vnbju.css';
import '../../css/o/orby34bzd.css';
import '../../css/h/h0lf65bzj.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/t/tld42dboo.css';
import '../../css/m/m34__5e4q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ki9m8mdiq"/><path class="vu0_vnbju"/><path class="orby34bzd"/><path class="h0lf65bzj"/><path class="sxs-rfblv"/><path class="tld42dboo"/><path class="m34__5e4q"/></g>`,
		"fallback": "kineticons:save-off-duotone",
	});
}

export default Component;
