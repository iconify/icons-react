import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/sdmjjqbkq.css';
import '../../css/i/ibbkhybcy.css';
import '../../css/k/k13b7ubii.css';
import '../../css/y/y4s4pmb7u.css';
import '../../css/f/f5spxzclx.css';
import '../../css/n/nzyd4p8sl.css';
import '../../css/x/x-21zwayg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="sdmjjqbkq"/><path class="ibbkhybcy"/><path class="k13b7ubii"/><path class="y4s4pmb7u"/><path class="f5spxzclx"/><path class="nzyd4p8sl"/><path class="x-21zwayg"/></g>`,
		"fallback": "fmicon:buildings-2-broken",
	});
}

export default Component;
