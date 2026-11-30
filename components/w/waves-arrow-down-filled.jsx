import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/l/l4w2qgb5x.css';
import '../../css/g/gyr7e8bxm.css';
import '../../css/s/s4b70qbku.css';
import '../../css/g/ga_2v9b1m.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG7TKtJd8F" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l4w2qgb5x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gyr7e8bxm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s4b70qbku"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ga_2v9b1m"/></g></mask><rect mask="url(#SVG7TKtJd8F)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:waves-arrow-down-filled",
	});
}

export default Component;
