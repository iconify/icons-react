import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fku0jmflq.css';
import '../../css/z/zi7l-bt0s.css';
import '../../css/s/s78w6hbve.css';
import '../../css/n/nf2hl-b1r.css';
import '../../css/v/vc--wpv5i.css';
import '../../css/s/stui2mbih.css';
import '../../css/p/pba3yvbri.css';
import '../../css/p/pq0a9ibqn.css';
import '../../css/n/n1mjunbsu.css';
import '../../css/j/jxtjktpbg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGG1ufqeCC" x1="0" x2="0" y1="0" y2="1"><stop class="fku0jmflq"/><stop offset="1" class="zi7l-bt0s"/></linearGradient><linearGradient id="SVGAGgOqcox" x1="0" x2="0" y1="0" y2="1"><stop class="s78w6hbve"/><stop offset="1" class="nf2hl-b1r"/></linearGradient><linearGradient id="SVG8rFzL68N" x1="0" x2="0" y1="0" y2=".6"><stop class="vc--wpv5i"/><stop offset="1" class="stui2mbih"/></linearGradient><path id="SVGHlteaedY" class="pba3yvbri"/><path id="SVGG8S5XcWJ" class="pq0a9ibqn"/><mask id="SVG11FlIbjk" width="32" height="32" x="-4" y="-4" maskUnits="userSpaceOnUse"><use href="#SVGHlteaedY" class="n1mjunbsu"/></mask></defs><use fill="url(#SVGAGgOqcox)" href="#SVGHlteaedY"/><g mask="url(#SVG11FlIbjk)"><use stroke="url(#SVG8rFzL68N)" href="#SVGHlteaedY" class="jxtjktpbg"/></g><use fill="url(#SVGG1ufqeCC)" href="#SVGG8S5XcWJ"/></g>`,
		"fallback": "fmicon-color:cloud-notif-glass-light",
	});
}

export default Component;
