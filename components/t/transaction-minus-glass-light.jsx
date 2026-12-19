import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fku0jmflq.css';
import '../../css/z/zi7l-bt0s.css';
import '../../css/s/s78w6hbve.css';
import '../../css/n/nf2hl-b1r.css';
import '../../css/v/vc--wpv5i.css';
import '../../css/s/stui2mbih.css';
import '../../css/a/akf-8bbra.css';
import '../../css/x/xcqpoz7xg.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGG1ufqeCC" x1="0" x2="0" y1="0" y2="1"><stop class="fku0jmflq"/><stop offset="1" class="zi7l-bt0s"/></linearGradient><linearGradient id="SVGAGgOqcox" x1="0" x2="0" y1="0" y2="1"><stop class="s78w6hbve"/><stop offset="1" class="nf2hl-b1r"/></linearGradient><linearGradient id="SVG8rFzL68N" x1="0" x2="0" y1="0" y2=".6"><stop class="vc--wpv5i"/><stop offset="1" class="stui2mbih"/></linearGradient><path id="SVGexI07bGH" class="akf-8bbra"/><path id="SVGZBooDbDf" class="xcqpoz7xg"/><mask id="SVGUMf51c4j" width="32" height="32" x="-4" y="-4" maskUnits="userSpaceOnUse"><use href="#SVGexI07bGH" class="n1mjunbsu"/></mask></defs><use fill="url(#SVGAGgOqcox)" href="#SVGexI07bGH"/><g mask="url(#SVGUMf51c4j)"><use stroke="url(#SVG8rFzL68N)" href="#SVGexI07bGH" class="jxtjktpbg"/></g><use fill="url(#SVGG1ufqeCC)" href="#SVGZBooDbDf"/></g>`,
		"fallback": "fmicon-color:transaction-minus-glass-light",
	});
}

export default Component;
