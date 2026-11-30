import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n8j4qgbdl.css';
import '../../css/b/bczeveb3w.css';
import '../../css/o/oapkgqbsn.css';
import '../../css/x/x1_r36phd.css';
import '../../css/z/zm2dyvb-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n8j4qgbdl"/><path class="n8j4qgbdl"/><path class="bczeveb3w"/><path class="oapkgqbsn"/><path class="x1_r36phd"/><path class="zm2dyvb-o"/></g>`,
		"fallback": "kineticons:badge-japanese-yen-duotone",
	});
}

export default Component;
