import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/g/g1xnggbba.css';
import '../../css/v/vtw7mokmy.css';
import '../../css/x/xt9qi7onf.css';
import '../../css/j/jl4rdeb9v.css';
import '../../css/r/r2biai6bn.css';
import '../../css/x/x2u48p8xz.css';
import '../../css/z/zuxbngiaa.css';
import '../../css/a/am1jwqbuj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="g1xnggbba"/><path class="vtw7mokmy"/><path class="xt9qi7onf"/><path class="jl4rdeb9v"/></g><path class="r2biai6bn"/><path class="x2u48p8xz"/><path class="zuxbngiaa"/><path class="am1jwqbuj"/>`,
		"fallback": "pikaicons:slack-duo-solid",
	});
}

export default Component;
