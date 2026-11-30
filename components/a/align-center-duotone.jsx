import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ctlqqabod.css';
import '../../css/z/za_scqbct.css';
import '../../css/o/o-q19acws.css';
import '../../css/t/t_l-p1bke.css';
import '../../css/e/e52pkqdpb.css';
import '../../css/b/bbj_fcggl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ctlqqabod"/><path class="za_scqbct"/><path class="o-q19acws"/><path class="t_l-p1bke"/><path class="e52pkqdpb"/><path class="bbj_fcggl"/></g>`,
		"fallback": "kineticons:align-center-duotone",
	});
}

export default Component;
