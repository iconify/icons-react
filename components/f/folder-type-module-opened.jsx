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
		"content": `<style>.bwep6fo8j {
  fill: var(--svg-color--00007f, #00007f);
}

.gqxlcbcia {
  fill: var(--svg-color--007f00, #007f00);
}

.jzrjd0bww {
  d: path("M21.39 7.86v2.77a.2.2 0 0 1-.1.16l-5.2 2.9a.2.2 0 0 1-.18 0l-5.21-2.9a.2.2 0 0 1-.09-.15V5.1a.2.2 0 0 1 .09-.17l5.2-2.9a.2.2 0 0 1 .2 0l5.18 2.9a.2.2 0 0 1 .1.17z");
}

.mmktz7bdc {
  fill: var(--svg-color--007f7c, #007f7c);
  d: path("m9.88 26.6l6.03 3.37a.2.2 0 0 0 .18 0l6.04-3.37l.1-.06l-.1-.07l-2-1.12a.2.2 0 0 0-.2 0l-3.83 2.13a.2.2 0 0 1-.2 0l-3.84-2.14a.2.2 0 0 0-.17 0l-2.03 1.13l-.1.06z");
}

.n-dqxsbxk {
  fill: var(--svg-color--7f0000, #7f0000);
}

.nofabz8os {
  fill: var(--svg-color--7bd7db, #7bd7db);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.p4zlsfbnl {
  fill: var(--svg-color--7c007f, #7c007f);
  d: path("M26.51 14.86a.13.13 0 0 1-.08-.13l.02-3.36a.13.13 0 0 0-.1-.13c-1-.48-2.92-1.57-3.94-2.06a.1.1 0 0 1-.09-.13V6.7l.2.09c1.74.83 4.3 2.18 6.02 3a.13.13 0 0 1 .1.15l-.03 5.3v.8z");
}

.s4faonbfj {
  fill: var(--svg-color--fff, #fff);
  d: path("m14.03 5.66l1.9 1.03a.2.2 0 0 0 .14 0l1.91-1.04l.07-.05l-.02-.02l-1.98-1.1l-.12.01l-.56.31l-1.43.8zm.9 4.94V8.7q0-.12-.1-.14L12.89 7.5l-.1-.04V9.4q0 .1.09.12l1.96 1.1l.1.05zm4.24-3.13l-2.03 1.1q-.07.05-.06.13v1.96l.06-.03l2.03-1.13a.1.1 0 0 0 .06-.14V7.44z");
}

.sr1190raj {
  fill: var(--svg-color--7f7c00, #7f7c00);
  d: path("M3.31 16.03v-.8l-.03-5.29a.13.13 0 0 1 .1-.14c1.73-.82 4.3-2.18 6.02-3l.2-.1v2.35a.1.1 0 0 1-.09.13c-1.02.48-2.93 1.58-3.95 2.06a.1.1 0 0 0-.1.1l.02 3.38a.13.13 0 0 1-.07.14z");
}

.u6qnfwbri {
  fill: var(--svg-color--7bd7db, #7bd7db);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="nofabz8os"/><path class="u6qnfwbri"/><g transform="matrix(.75 0 0 .75 7.35 7.35)"><path class="mmktz7bdc"/><path class="sr1190raj"/><path class="p4zlsfbnl"/><g class="n-dqxsbxk"><g id="SVGaZzD54FB"><path class="jzrjd0bww"/><path class="s4faonbfj"/></g></g><use x="8.61" y="12.88" href="#SVGaZzD54FB" class="bwep6fo8j"/><use x="-8.61" y="12.88" href="#SVGaZzD54FB" class="gqxlcbcia"/></g>`,
		"fallback": "vscode-icons:folder-type-module-opened",
	});
}

export default Component;
