import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vc--wpv5i.css';
import '../../css/n/nr1cb9sec.css';
import '../../css/e/et63pmbox.css';
import '../../css/j/jl5p24bsi.css';
import '../../css/j/jv1reeg9n.css';
import '../../css/v/v_33ag8gk.css';
import '../../css/v/vuy2guq4j.css';
import '../../css/c/c567dfbxc.css';
import '../../css/w/wnjz5dcqc.css';
import '../../css/n/nx4lw1bcx.css';
import '../../css/v/v77qj6v7c.css';
import '../../css/y/ys8hoxb6g.css';
import '../../css/p/p3iipo9wn.css';
import '../../css/y/yqqhgikfb.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><radialGradient id="SVGnGmTychY" cx="63.724" cy="59.518" r="39.287" fx="63.724" fy="59.518" gradientUnits="userSpaceOnUse"><stop offset=".03" class="vc--wpv5i"/><stop offset=".62" class="nr1cb9sec"/><stop offset=".62" class="et63pmbox"/><stop offset=".7" class="jl5p24bsi"/><stop offset=".78" class="jv1reeg9n"/><stop offset=".85" class="v_33ag8gk"/><stop offset=".93" class="vuy2guq4j"/><stop offset="1" class="c567dfbxc"/></radialGradient></defs><path fill="url(#SVGnGmTychY)" class="wnjz5dcqc"/><path class="nx4lw1bcx"/><path class="v77qj6v7c"/><path class="ys8hoxb6g"/><path class="p3iipo9wn"/><path class="yqqhgikfb"/>`,
		"fallback": "devicon:metasploit",
	});
}

export default Component;
