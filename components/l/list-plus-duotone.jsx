import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bqd4aleqz.css';
import '../../css/u/uc9sf-bom.css';
import '../../css/g/g3ht8knnd.css';
import '../../css/t/t8tag8bop.css';
import '../../css/z/zuq50yirf.css';
import '../../css/z/zpqeanbke.css';
import '../../css/q/qglsdwbfm.css';
import '../../css/v/vasg4w-gm.css';
import '../../css/x/x2sfcqbvg.css';
import '../../css/n/n-dhtrytr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bqd4aleqz"/><path class="uc9sf-bom"/><path class="g3ht8knnd"/><path class="t8tag8bop"/><path class="zuq50yirf"/><path class="zpqeanbke"/><path class="qglsdwbfm"/><path class="vasg4w-gm"/><path class="x2sfcqbvg"/><path class="n-dhtrytr"/></g>`,
		"fallback": "kineticons:list-plus-duotone",
	});
}

export default Component;
