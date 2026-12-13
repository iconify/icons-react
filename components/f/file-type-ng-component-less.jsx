import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.b6r6x2k9z {
  stop-color: var(--svg-color--2a4f84, #2a4f84);
}

.c5als9b3c {
  d: path("M0 0h223v236H0z");
}

.e2e82nbve {
  stop-color: var(--svg-color--b13138, #b13138);
}

.ho413kbqm {
  stop-color: var(--svg-color--de3641, #de3641);
}

.i7m0t52pv {
  fill: var(--svg-color--f6f6f6, #f6f6f6);
  d: path("M13.37 26.61h-.24c-.3 0-.4-.14-.4-.43v-5.4a1 1 0 0 0-.22-.7c-.12-.12-.32-.12-.64-.12h-.63v6.46a1.6 1.6 0 0 0 .28 1a1.1 1.1 0 0 0 .92.31a6 6 0 0 0 1.01-.1a2 2 0 0 0 .04-.4a2 2 0 0 0-.12-.63Z");
}

.lpe4obkyo {
  d: path("M24.35 15.84a2 2 0 0 1 1.58 1.89a1.7 1.7 0 0 1-.66 1.4a3 3 0 0 1-1.86.56a4.6 4.6 0 0 1-2.24-.62a2 2 0 0 1 .16-.67a2 2 0 0 1 .35-.57a4 4 0 0 0 1.65.5a1 1 0 0 0 .5-.12a.3.3 0 0 0 .19-.3q0-.35-.55-.53l-.65-.24q-1.48-.54-1.48-1.77a1.8 1.8 0 0 1 .62-1.42a2.6 2.6 0 0 1 1.7-.65a5 5 0 0 1 1.13.15a5 5 0 0 1 1.03.47a2 2 0 0 1-.13.73a1.2 1.2 0 0 1-.38.56a4 4 0 0 0-1.66-.45a.5.5 0 0 0-.36.1a.3.3 0 0 0-.13.3q0 .26.45.42z");
}

.m_ik79n2s {
  stop-color: var(--svg-color--172e4e, #172e4e);
}

.mjsprxb2d {
  d: path("M15.26 15.9a3 3 0 0 0-.17-.98a2 2 0 0 0-.5-.79a2 2 0 0 0-.77-.5a3 3 0 0 0-1.03-.33a3 3 0 0 0-1.18.36a2 2 0 0 0-.82.65a3 3 0 0 0-.5.97a4 4 0 0 0-.15 1.2a6 6 0 0 0 .13 1.27a3 3 0 0 0 .45 1a2 2 0 0 0 .82.66a3 3 0 0 0 1.25.28a4 4 0 0 0 2.32-.71a2 2 0 0 0-.48-1.08a6 6 0 0 1-.86.26a3 3 0 0 1-.66.07a1 1 0 0 1-.81-.29a1.2 1.2 0 0 1-.27-.77h3.08a5 5 0 0 0 .16-1.25m-3.25.08a2.4 2.4 0 0 1 .21-1a.6.6 0 0 1 .56-.26a.7.7 0 0 1 .58.28a2 2 0 0 1 .2.9V16z");
}

.pwlwrwtac {
  fill: var(--svg-color--f6f6f6, #f6f6f6);
}

.pzp2-_bte {
  d: path("M28.56 19.82a2.4 2.4 0 0 1-2.4 2.4H6a2.4 2.4 0 0 1-2.36-2.4V12.2a2.4 2.4 0 0 1 2.4-2.4h20.1a2.4 2.4 0 0 1 2.43 2.4Z");
}

.vzhcatvxf {
  d: path("m222.1 39.2l-8.04 125.9L137.4 0zM169 202l-58 33l-58-33l12-28.6h92zM111.04 62.67l30.36 73.8H80.7zM7.94 165.1L0 39L84.7 0z");
}

.yagxylmfe {
  stop-color: var(--svg-color--de3641, #de3641);
  stop-opacity: 0;
}

.yoj2x5unv {
  stop-color: var(--svg-color--294e82, #294e82);
}

.zckvehbhj {
  fill: var(--svg-color--f6f6f6, #f6f6f6);
  stroke: var(--svg-color--404040, #404040);
  stroke-miterlimit: 10;
  stroke-width: var(--svg-stroke-width--0-2px, 0.2px);
  d: path("M28.94 25.55a1.3 1.3 0 0 0-.42 1v1.65a1.4 1.4 0 0 1-.54 1.24a2.4 2.4 0 0 1-1.33.44h-.3v-.82a1 1 0 0 0 .48-.27a1.1 1.1 0 0 0 .33-.83v-1.32a2 2 0 0 1 .2-1.06a2 2 0 0 1 .97-.67a2 2 0 0 1-1.06-.95a2 2 0 0 1-.1-.92v-1.2a1.2 1.2 0 0 0-.3-.85a.8.8 0 0 0-.52-.26v-.76h.72a1.4 1.4 0 0 1 .84.36a1.6 1.6 0 0 1 .54.8a2 2 0 0 1 .07.56v1.4a1.6 1.6 0 0 0 .4 1.11a2 2 0 0 0 .68.39v.63a2 2 0 0 0-.66.33Zm-18.6-5.59h-.29a1.4 1.4 0 0 0-.81.36a1.4 1.4 0 0 0-.54.8a3 3 0 0 0-.04.56v1.4a1.6 1.6 0 0 1-.43 1.12a2 2 0 0 1-.78.38v.63a2 2 0 0 1 .76.34a1.3 1.3 0 0 1 .46 1v1.65a1.4 1.4 0 0 0 .5 1.24a2.4 2.4 0 0 0 1.33.44h.34v-.82a1 1 0 0 1-.51-.27a1.1 1.1 0 0 1-.3-.83v-1.33a2 2 0 0 0-.25-1.05a2 2 0 0 0-.96-.67a2 2 0 0 0 1.06-.94a2 2 0 0 0 .14-.93v-1.2a1.2 1.2 0 0 1 .26-.85a1 1 0 0 1 .45-.22h.35v-.8z");
}
</style><defs><linearGradient id="SVGnZPfRdsQ"><stop class="ho413kbqm"/><stop offset="1" class="e2e82nbve"/></linearGradient><linearGradient id="SVGKDupbeDW"><stop class="ho413kbqm"/><stop offset="1" class="yagxylmfe"/></linearGradient><linearGradient id="SVGyKO4M8Nr" x1="16.1" x2="16.1" y1="9.79" y2="22.21" gradientUnits="userSpaceOnUse"><stop offset=".15" class="b6r6x2k9z"/><stop offset=".39" class="yoj2x5unv"/><stop offset="1" class="m_ik79n2s"/></linearGradient><clipPath id="SVGb2ZjheUX"><path class="c5als9b3c"/></clipPath></defs><g clip-path="url(#SVGb2ZjheUX)" transform="translate(2.3 2)scale(.1191)"><g fill="url(#SVGnZPfRdsQ)"><path id="SVG7aIT6dht" class="vzhcatvxf"/></g><use fill="url(#SVGKDupbeDW)" href="#SVG7aIT6dht"/></g><path fill="url(#SVGyKO4M8Nr)" transform="translate(5.75 12.15)scale(.79827)" class="pzp2-_bte"/><g transform="translate(5.75 12.15)scale(.79827)" class="pwlwrwtac"><path id="SVGGBSeIbXp" class="lpe4obkyo"/><use x="-5.25" href="#SVGGBSeIbXp"/><path class="mjsprxb2d"/></g><path class="zckvehbhj"/><path class="i7m0t52pv"/>`,
		"fallback": "vscode-icons:file-type-ng-component-less",
	});
}

export default Component;
